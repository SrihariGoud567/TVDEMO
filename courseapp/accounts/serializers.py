from rest_framework import serializers
from rest_framework import serializers
from .models import CustomUser

class RegisterSerializer(serializers.ModelSerializer):

    class Meta:
        model = CustomUser
        fields = ['username', 'password', 'mobile']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        user = CustomUser(
            username=validated_data['username'],
            mobile=validated_data['mobile']
        )
        user.set_password(validated_data['password'])  # 🔥 important
        user.save()
        return user