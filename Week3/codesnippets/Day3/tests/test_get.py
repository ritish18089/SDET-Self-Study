import json

def test_get_user(api_context):

    response = api_context.get(
        "/api/users/2",
        timeout=5000
    )

    print("\nStatus Code:", response.status)
    print("\nResponse:")
    print(json.dumps(response.json(), indent=4))

    assert response.status == 200