from django.shortcuts import render
def home(request):
    return render(request, 'store/home.html')
def cart(request):
    return render(request, 'store/cart.html')
def user_login(request):
    return render(request, 'store/login.html')
def register(request):
    return render(request, 'store/register.html')
def product_detail(request):
    return render(request, 'store/product_detail.html')
def order(request):
    return render(request, 'store/order.html')