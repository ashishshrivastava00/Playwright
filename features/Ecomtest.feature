Feature: Ecommerce Validation
@Regression
  Scenario: Placing the Order
    Given login to Ecom application with "asgugma@gmail.com" and "Learn@1234"
    When Add Item "ZARA COAT 4" to cart
    Then Verify that "ZARA COAT 3" should displayed on cart page
    When Enter valid details and place the Order
    Then Verify that the order displayed on Order history page 

@Validation
  Scenario Outline:  Placing the Order
    Given login to Ecom2 application with "<username>" and "<password>"
   Then Verify error message is displayed

   Examples:
     
   |username         | password |
   |asgugma@gmail.com|Learn@1234|