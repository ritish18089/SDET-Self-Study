import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  iterations: 20,
};

export default function () {
  const response = http.get('https://test.k6.io/');

  check(response, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}