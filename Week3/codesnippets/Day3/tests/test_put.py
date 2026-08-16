import json

def test_update_user(api_context):

    payload = {
        "name": "Ratish",
        "job": "Senior QA Engineer"
    }

    response = api_context.put(
        "/api/users/2",
        data=payload,
        timeout=5000
    )

    print("\nStatus Code:", response.status)
    print("\nResponse:")
    print(json.dumps(response.json(), indent=4))

    assert response.status == 200