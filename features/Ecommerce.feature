Feature: Ecommerce validations

    @Regression
    Scenario: Placing the Order
        Given a login to Ecommerce application with "anshika@gmail.com" and "password"
        When Add "zara coat 3" to Cart
        Then Verify "zara coat 3" is displayed in the Cart
        When Enter valid details and Place the Order
        Then Verify order is present in the OrderHistory


    @Validation
    Scenario Outline: Scenario Outline name: Placing the Order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username          | password |
            | anshika@gmail.com | password |
            | hello@gmail.com   | wrongPwd |

