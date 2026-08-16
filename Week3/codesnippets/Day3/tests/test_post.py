import json

def test_create_user(api_context):

    payload = {
        "name": "Ratish",
        "job": "QA Engineer"
    }

    response = api_context.post(
        "/api/users",
        data=payload,
        timeout=5000
    )

    print("\nStatus Code:", response.status)
    print("\nResponse:")
    print(json.dumps(response.json(), indent=4))

    assert response.status == 201