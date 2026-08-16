import { test, expect } from '@playwright/test';

test('Delete User', async ({ request }) => {

  const response = await request.delete(
    'https://reqres.in/api/users/2',
    {
      headers: {
        'x-api-key': 'free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy' 
      }
    }
  );

  console.log("Status Code:", response.status());

  const responseBody = await response.text();
  console.log("Response Body:", responseBody);

  expect(response.status()).toBe(204);

  console.log("User deleted successfully.");

});