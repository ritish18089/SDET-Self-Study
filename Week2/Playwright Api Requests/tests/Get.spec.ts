import { test, expect } from '@playwright/test';

test('GET User', async ({ request }) => {
  const response = await request.get(
    'https://reqres.in/api/users/2',
    {
      headers: {
        'x-api-key': 'free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy'
      }
    }
  );

  console.log("Status:", response.status());

  const body = await response.json();

  console.log("Response Body:");
  console.log(body);

  expect(response.status()).toBe(200);
  expect(body.data.id).toBe(2);
});