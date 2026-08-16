import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
};

export default function () {
  const response = http.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  check(response, {
    'status is 200': (r) => r.status === 200,
  });
}