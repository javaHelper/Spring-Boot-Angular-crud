# Spring Boot Security CRUD example

# Get All Users

```bash
curl --location 'http://localhost:8080/api/users' \
--header 'Cookie: JSESSIONID=931B6FC991C54A72C85E1EDF27826FB0'
```

# Get User by ID

```bash
curl --location 'http://localhost:8080/api/users/1' \
--header 'Cookie: JSESSIONID=931B6FC991C54A72C85E1EDF27826FB0'
```

# Create New User

```bash
curl --location 'http://localhost:8080/api/users' \
--header 'Cookie: JSESSIONID=931B6FC991C54A72C85E1EDF27826FB0' \
--form 'firstName="Jack"' \
--form 'lastName="Doe"' \
--form 'email="jack.doe@yahoo.com"' \
--form 'password="password"' \
--form 'image=@"/Users/prats/Downloads/john_doe.jpeg"'
```           

# Update User

```bash
curl --location --request PUT 'http://localhost:8080/api/users/1' \
--header 'Cookie: JSESSIONID=931B6FC991C54A72C85E1EDF27826FB0; JSESSIONID=931B6FC991C54A72C85E1EDF27826FB0' \
--form 'firstName="Johnn"' \
--form 'lastName="Doe"' \
--form 'email="johnn.doe@yahoo.com"' \
--form 'password="password"' \
--form 'image=@"/Users/prats/Downloads/john_doe.jpeg"'
```  