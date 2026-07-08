from django.urls import path    
from . import views
urlpatterns = [
    path('', views.home ,name='home'),
    path('cart/', views.cart, name='cart'),
    path('login/', views.user_login, name='login'),
    path('register/', views.register, name='register'),
    path('product/',views.product_detail,name='product'),
    path('order/',views.order,name='order'),
    path('product/<int:id>/', views.product_detail, name='product_detail'), 

]
