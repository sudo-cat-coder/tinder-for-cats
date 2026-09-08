from django.urls import include , path
from .views import *

urlpatterns = [
    path('' , view=Matched.as_view()),
]