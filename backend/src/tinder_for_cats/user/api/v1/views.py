from django.http import HttpResponse
from rest_framework.decorators import api_view
from rest_framework.status import *
from rest_framework.authentication import SessionAuthentication
from rest_framework.parsers import MultiPartParser, FormParser
from ...models import User, Profile, UserPreference
from rest_framework import permissions, viewsets
from .serializer import UserPreferenceSerialiazer, UserSerializer, ProfileSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView, Response
from rest_framework.mixins import RetrieveModelMixin
from tinder_for_cats.user.api.v1 import serializer
from rest_framework import generics
from django.shortcuts import get_object_or_404


class UserAPiView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, id=None):
        if id is not None:
            user = User.objects.get(id=id)
            serializer = UserSerializer(user)
            return Response(serializer.data)
        user = User.objects.all()
        serializer = UserSerializer(user, many=True)
        return Response(serializer.data)


class userSignUp(APIView):

    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response({
                'message': 'User created successfully',
                'user': {
                    'id': user.id,
                    'email': user.email,
                }
            }, status=HTTP_201_CREATED)
        return Response(serializer.errors, status=HTTP_400_BAD_REQUEST)

    def get(self, request):
        return HttpResponse('hello')


class ProfileUpdate(generics.RetrieveUpdateAPIView):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    lookup_field = 'pk'
    parser_classes = [MultiPartParser, FormParser]


class AllProfile(APIView):
    def get(self, request):
        query = Profile.objects.all()
        serializer = ProfileSerializer(query, many=True, context={'request': request})
        return Response(serializer.data)


@api_view(['GET'])
def Add_likes(request, pk):
    query = Profile.objects.get(pk=pk)
    serializer = ProfileSerializer(query, context={'request': request})
    query.add_like()
    query.save()
    return Response(serializer.data['likes'])


@api_view(['GET'])
def Reduce_likes(request, pk):
    query = Profile.objects.get(pk=pk)
    serializer = ProfileSerializer(query)
    query.reduce_like()
    query.save()
    return Response(serializer.data['likes'])


class UserPrefrenc(APIView):

    def get(self, request, id=None):
        if id is not None:
            query = UserPreference.objects.get(pk=id)
            serializer = UserPreferenceSerialiazer(query)
            return Response(serializer.data)

        query = UserPreference.objects.all()
        serializer = UserPreferenceSerialiazer(query, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = UserPreferenceSerialiazer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=HTTP_400_BAD_REQUEST)

    def put(self, request, id=None):
        if id is None:
            return Response({'error': 'id is required for update'}, status=HTTP_400_BAD_REQUEST)
        query = UserPreference.objects.get(pk=id)
        serializer = UserPreferenceSerialiazer(query, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=HTTP_400_BAD_REQUEST)
