import random


def main():
    secret = random.randint(1, 20)
    attempts = 0

    print("Guess the Number!")
    print("I'm thinking of a number between 1 and 20. (type 'q' to quit)\n")

    while True:
        user_input = input("Your guess: ").strip().lower()
        if user_input == "q":
            print(f"Bye! The number was {secret}.")
            break

        if not user_input.isdigit():
            print("Please enter a whole number from 1 to 20.")
            continue

        guess = int(user_input)
        if guess < 1 or guess > 20:
            print("Please enter a number from 1 to 20.")
            continue

        attempts += 1

        if guess == secret:
            print(f"Correct! You guessed it in {attempts} attempt(s).")
            break
        elif guess < secret:
            print("Too low. Try again!")
        else:
            print("Too high. Try again!")


if __name__ == "__main__":
    main()



