from dataclasses import field
from email.policy import default
from ...models import *
from rest_framework import serializers



class UserSerializer(serializers.ModelSerializer):

    password1 = serializers.CharField(write_only=True)
    password = serializers.CharField(write_only=True)


    class Meta:
        model = User
        fields = ['id','email' , 'name' , 'password' , 'password1']
        extra_kwargs = {
            'password1': {
                'write_only': True
            }
        }

    def validate(self, data):
        if data['password'] != data['password1']:
            raise serializers.ValidationError("password dosn't match")
        return data

    def create(self, validated_data):

        validated_data.pop('password1')

        user = User.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            name=validated_data['name']
        )

        return user

    

class UserPreferenceSerialiazer(serializers.ModelSerializer):

    class Meta:
        model = UserPreference
        fields = ['profile' , 'hobbies' , 'job' ,'city' , 'country' ]

class ProfileSerializer(serializers.ModelSerializer):

    likes = serializers.BigIntegerField(read_only=True)
    name = serializers.CharField(source='user.name')
    # perfrece = UserPreferenceSerialiazer(source='prefrence',read_only=True)

    class Meta:
        model = Profile
        fields = ['user' ,'avatar' , 'name' , 'username' , 'bio' ,'gender' , 'age' , 'likes']
        read_only_fields = ['user']
    

    def validate_username(self,value):
        if Profile.objects.filter(username=value).exclude(pk=self.instance.pk).exists():
            raise serializers.ValidationError('username already exists')
        
        return value
    
    def update(self, instance, validated_data):
        user_data = validated_data.pop('user' , {})

        if 'name' in user_data:
            instance.user.name = user_data['name']
            instance.user.save(update_fields=['name'])
        return super().update(instance, validated_data)

        
