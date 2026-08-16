def test_delete_user(api_context):
    
    response = api_context.delete(
        "/api/users/2",
        timeout=5000
    )

    print("\nStatus Code:", response.status)

    if response.status == 204:
        print("\nResponse:\nNo Content")

    assert response.status == 204