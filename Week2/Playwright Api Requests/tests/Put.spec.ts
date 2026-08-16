import { test, expect } from '@playwright/test';

test('Update User', async ({ request }) => {

  const response = await request.put(
    'https://reqres.in/api/users/2',
    {
      headers: {
        'x-api-key': 'free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy'
      },
      data: {
        name: 'Ratish',
        job: 'Senior SDET'
      }
    }
  );

  console.log("Status Code:", response.status());

  const body = await response.json();

  console.log("Response Body:");
  console.log(body);

  expect(response.status()).toBe(200);
  expect(body.name).toBe('Ratish');
  expect(body.job).toBe('Senior SDET');

});