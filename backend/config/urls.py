from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)


urlpatterns = [

    # Django Admin
    path(
        'admin/',
        admin.site.urls
    ),

    # Products
    path(
        'api/',
        include('products.urls')
    ),

    # Accounts
    path(
        'api/accounts/',
        include('accounts.urls')
    ),

    #cart
    path(
        'api/cart/', 
        include('cart.urls')
    ),
    
    # Login
    path(
        'api/accounts/login/',
        TokenObtainPairView.as_view(),
        name='token_obtain_pair'
    ),

    # Refresh JWT Token
    path(
        'api/accounts/token/refresh/',
        TokenRefreshView.as_view(),
        name='token_refresh'
    ),
    
]


# Serve product images during development
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )