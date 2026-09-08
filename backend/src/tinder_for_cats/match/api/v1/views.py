from rest_framework import generics
from rest_framework.status import *
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .serializer import *
from ...models import Match
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.authentication import SessionAuthentication


class Matched(generics.CreateAPIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication, SessionAuthentication]
    serializer_class = MatchSerialzer
