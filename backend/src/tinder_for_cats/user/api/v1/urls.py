from profile import Profile

from rest_framework import routers
from django.urls import include , path
from .views import *
from rest_framework.routers import DefaultRouter
from rest_framework.urlpatterns import format_suffix_patterns

# urlpatterns = [
#     #...
#     path("", UserViewSet.as_view({'get' : 'list' , 'post' : 'list'})),
#     path("?<int:id>", UserViewSet.as_view({'get' : 'id'})),
#]

# router = DefaultRouter() 
# router.register('',UserAPiView,basename='post')
# router.register('<int:id>' , UserAPiView, basename='user-detail')
# # router.register('',UserViewSet,basename='post')

urlpatterns = [
    path('', UserAPiView.as_view(), name='user-list'),
    path('<int:id>/', UserAPiView.as_view(), name='user-detail'),

    #sign in
    path('signup' , view=userSignUp.as_view()),

    #profile
    path('my-profile' , ProfileGetAndUpdate.as_view()),
    path('profile/' , AllProfile.as_view()),

    #likes
    path('profile/<int:pk>/likes' , Add_likes),
    path('profile/<int:pk>/reducelikes' , Reduce_likes),


    #UserPrefrence
    path('prefrence' , view=UserPrefrenc.as_view()),
    path('prefrence/<int:id>' , view=UserPrefrenc.as_view()),
]
