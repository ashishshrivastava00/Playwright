Feature: Ecommerce2 Validation
@Validation
  Scenario Outline:  Placing the Order
    Given login to Ecom2 application with "<username>" and "<password>"
   Then Verify error message is displayed

   Examples:
     
   |username         | password |
   |asgugma@gmail.com|Learn@1234|