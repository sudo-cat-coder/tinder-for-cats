
import profile
from django.contrib.contenttypes.fields import GenericRel
from django.http import HttpResponse
from django.template.base import kwarg_re
from rest_framework.decorators import api_view
from rest_framework.status import *
from rest_framework.authentication import SessionAuthentication
from ...models import User,Profile,UserPreference
from rest_framework import permissions, viewsets
from .serializer import UserPreferenceSerialiazer, UserSerializer , ProfileSerializer
from rest_framework.permissions import IsAuthenticated ,AllowAny
from rest_framework.views import APIView, Response
from rest_framework.mixins import RetrieveModelMixin
from tinder_for_cats.user.api.v1 import serializer
from rest_framework import generics
from django.shortcuts import get_object_or_404
from rest_framework.parsers import FileUploadParser
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.throttling import UserRateThrottle ,AnonRateThrottle
from rest_framework.renderers import JSONRenderer, BrowsableAPIRenderer
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.parsers import MultiPartParser, FormParser


# class UserViewSet(viewsets.ModelViewSet):

#     queryset = User.objects.all()
#     serializer_class = UserSerializer
#     # permission_classes = [permissions.IsAuthenticated]
    
class UserAPiView(APIView):

    # authentication_classes = [IsAuthenticated]
    permission_classes = [IsAuthenticated]

    def get(self,request,id=None):
        if id is not None:
            user = User.objects.get(id=id)
            serializer = UserSerializer(user)
            print(self.kwargs)
            return Response(serializer.data)
        user = User.objects.all()
        serializer = UserSerializer(user,many=True)
        # print(request.parsers[1])
        return Response(serializer.data)



class UserSignUp(APIView):
    # queryset = User.objects.all()
    permission_classes = [AllowAny]
    throttle_classes = [AnonRateThrottle]
    
    def post(self,request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user=user)
            
            return Response({
                'message': 'User created successfully',
                'user': {
                    'email': user.email,
                    'refresh':str(refresh),
                    'access':str(refresh.access_token)
                }
            }, status=HTTP_201_CREATED)
        
        return Response({'message' : 'user created once'})
    
    def get(self,request):
        return HttpResponse('hello')



class ProfileGetAndUpdate(generics.RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication, SessionAuthentication]
    # serializer_class = ProfileSerializer
    # parser_classes = [MultiPartParser, FormParser]
    
    
    def get_object(self):
        return Profile.objects.get(user=self.request.user)
    
    def get_serializer(self, *args, **kwargs):
        kwargs['partial'] = True
        kwargs['context'] = {"request": self.request}
        return ProfileSerializer(*args, **kwargs)
    

class AllProfile(APIView):
    permission_classes = [IsAuthenticated ,]
    authentication_classes = [JWTAuthentication,SessionAuthentication]
    throttle_classes = [UserRateThrottle ,AnonRateThrottle]
    
    def get(self,request):
        # if request.auth is not None :
        query = Profile.objects.all().exclude(user=request.user).order_by('user')
        # query = Profile.objects.all()
        
        serializer = ProfileSerializer(query , many=True,context={'request' : request})
        
        return Response(serializer.data)
        # return Response({'message' : 'request not auth'} , status=HTTP_401_UNAUTHORIZED)


@api_view(['GET'])
def Add_likes(request,pk):
    if request.method == 'GET':
        query = Profile.objects.get(pk=pk)
        serializer = ProfileSerializer(query,context={'request':request})
        query.add_like()
        query.save()
        return Response(serializer.data['likes'])
    if request.method == 'POST':
        ...

@api_view(['GET'])
def Reduce_likes(request,pk):
    if request.method == 'GET':
        query = Profile.objects.get(pk=pk)
        serializer = ProfileSerializer(query)
        query.reduce_like()
        query.save()
        return Response(serializer.data['likes'])




class UserPrefrenc(APIView):
    
    def get(self,request,id=None):
        # profile_query = Profile.objects.get(user=1)
        if id is not None:
            query = UserPreference.objects.get(pk=id)
            serializer = UserPreferenceSerialiazer(query)
            # profile_serializer = ProfileSerializer(profile_query)
            data = {'hobbies':serializer.data}
            return Response(data)

        query = UserPreference.objects.all()

        serializer = UserPreferenceSerialiazer(query,many=True)
        # profile_serializer = ProfileSerializer(profile_query)
        data = {'hobbies':serializer.data}
        return Response(data)

    def post(self,request):
        serializer = UserPreferenceSerialiazer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response('error in post request' , status=HTTP_204_NO_CONTENT)



