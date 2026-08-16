import { test, expect } from '@playwright/test';

test('Create User', async ({ request }) => {

  const response = await request.post(
    'https://reqres.in/api/users',
    {
      headers: {
        'x-api-key': 'free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy'
      },
      data: {
        name: 'Ratish',
        job: 'SDET'
      }
    }
  );

  console.log("Status Code:", response.status());

  const body = await response.json();

  console.log("Response Body:");
  console.log(body);

  expect(response.status()).toBe(201);
  expect(body.name).toBe('Ratish');
  expect(body.job).toBe('SDET');

});