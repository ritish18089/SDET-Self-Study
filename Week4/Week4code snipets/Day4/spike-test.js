import http from 'k6/http';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 5 },
    { duration: '5s', target: 50 },
    { duration: '10s', target: 50 },
    { duration: '5s', target: 5 },
    { duration: '10s', target: 5 },
  ],
};

export default function () {
  const response = http.get('https://test.k6.io/');

  check(response, {
    'status is 200': (r) => r.status === 200,
  });
}