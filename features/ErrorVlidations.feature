Feature: Ecommerce validations

    @Validation
    Scenario Outline: Scenario Outline name: Placing the Order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username          | password |
            | anshika@gmail.com | password |
            | hello@gmail.com   | wrongPwd |
