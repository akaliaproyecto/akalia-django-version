from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status
from django.contrib.auth import get_user_model

User = get_user_model()


class AuthAPITest(APITestCase):
    def test_register_login_logout(self):
        # Register
        url = reverse('api-register')
        data = {'username': 'testuser', 'email': 'test@example.com', 'password': 'secret123'}
        resp = self.client.post('/api/register/', data, format='json')
        # registration should return token and user
        self.assertIn(resp.status_code, (status.HTTP_201_CREATED, status.HTTP_200_OK))
        self.assertIn('token', resp.data)

        token = resp.data['token']

        # Access protected endpoint (list users) without token should fail
        resp2 = self.client.get('/api/usuarios/')
        self.assertEqual(resp2.status_code, status.HTTP_401_UNAUTHORIZED)

        # With token should succeed
        self.client.credentials(HTTP_AUTHORIZATION='Token ' + token)
        resp3 = self.client.get('/api/usuarios/')
        self.assertEqual(resp3.status_code, status.HTTP_200_OK)

        # Logout
        resp4 = self.client.post('/api/logout/')
        self.assertEqual(resp4.status_code, status.HTTP_200_OK)
