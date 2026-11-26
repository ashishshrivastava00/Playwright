Feature: Ecommerce Validation

  Scenario: Placing the Order
    Given login to Ecom application with "asgugma@gmail.com" and "Learn@1234"
    When Add Item "ZARA COAT 3" to cart
    Then Verify that "ZARA COAT 3" should displayed on cart page
    When Enter valid details and place the Order
    Then Verify that the order displayed on Order history page 