from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from .models import Cart, CartItem
from .serializers import CartSerializer
from products.models import Product


class CartView(APIView):
    permission_classes = [IsAuthenticated]

    def get_cart(self, user):
        cart, created = Cart.objects.get_or_create(user=user)
        return cart

    # GET CART
    def get(self, request):
        cart = self.get_cart(request.user)

        serializer = CartSerializer(
            cart,
            context={'request': request}
        )

        return Response(serializer.data)

    # ADD PRODUCT TO CART
    def post(self, request):
        product_id = request.data.get('product_id')
        quantity = request.data.get('quantity', 1)

        if not product_id:
            return Response(
                {'error': 'product_id is required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            quantity = int(quantity)
        except (TypeError, ValueError):
            return Response(
                {'error': 'quantity must be a number'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if quantity < 1:
            return Response(
                {'error': 'quantity must be at least 1'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            product = Product.objects.get(
                id=product_id
            )
        except Product.DoesNotExist:
            return Response(
                {'error': 'Product not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        if product.stock <= 0:
            return Response(
                {'error': 'Product is out of stock'},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart = self.get_cart(request.user)

        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product
        )

        new_quantity = (
            quantity
            if created
            else cart_item.quantity + quantity
        )

        if new_quantity > product.stock:
            return Response(
                {
                    'error': (
                        f'Only {product.stock} items '
                        'are available'
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_item.quantity = new_quantity
        cart_item.save()

        serializer = CartSerializer(
            cart,
            context={'request': request}
        )

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )


class CartItemView(APIView):
    permission_classes = [IsAuthenticated]

    # UPDATE QUANTITY
    def put(self, request, item_id):
        try:
            cart = Cart.objects.get(
                user=request.user
            )

            cart_item = CartItem.objects.get(
                id=item_id,
                cart=cart
            )

        except Cart.DoesNotExist:
            return Response(
                {'error': 'Cart not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        except CartItem.DoesNotExist:
            return Response(
                {'error': 'Cart item not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        quantity = request.data.get('quantity')

        try:
            quantity = int(quantity)
        except (TypeError, ValueError):
            return Response(
                {'error': 'quantity must be a number'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if quantity < 1:
            return Response(
                {'error': 'quantity must be at least 1'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if quantity > cart_item.product.stock:
            return Response(
                {
                    'error': (
                        f'Only {cart_item.product.stock} '
                        'items are available'
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_item.quantity = quantity
        cart_item.save()

        serializer = CartSerializer(
            cart,
            context={'request': request}
        )

        return Response(serializer.data)


    # REMOVE ITEM
    def delete(self, request, item_id):
        try:
            cart = Cart.objects.get(
                user=request.user
            )

            cart_item = CartItem.objects.get(
                id=item_id,
                cart=cart
            )

        except Cart.DoesNotExist:
            return Response(
                {'error': 'Cart not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        except CartItem.DoesNotExist:
            return Response(
                {'error': 'Cart item not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        cart_item.delete()

        serializer = CartSerializer(
            cart,
            context={'request': request}
        )

        return Response(serializer.data)