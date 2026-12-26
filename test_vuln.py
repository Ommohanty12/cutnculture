SECRET_KEY = "sk_live_test_1234567890"

def get_user(cursor, email):
    cursor.execute(f"SELECT * FROM users WHERE email = '{email}'")
