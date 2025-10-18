export class BankAccount {
    #accountNumber;
    #balance;
    #isActive;

    constructor(number, initialBalance, active) {
        this.#accountNumber = number;
        this.#balance = initialBalance;
        this.#isActive = active;
        console.log(`BankAccount ${this.#accountNumber} created.`);
    }

    get accountNumber() {
        return this.#accountNumber;
    }

    set accountNumber(newNumber) {
        if (typeof newNumber === 'string' && newNumber.length > 0) {
            this.#accountNumber = newNumber;
        } else {
            console.error("Недопустимый номер счета.");
        }
    }

    get balance() {
        return this.#balance;
    }

    set balance(newBalance) {
        if (typeof newBalance === 'number' && newBalance >= 0) {
            this.#balance = newBalance;
        } else {
            console.error("Баланс должен быть неотрицательным числом.");
        }
    }

    get isActive() {
        return this.#isActive;
    }

    set isActive(status) {
        if (typeof status === 'boolean') {
            this.#isActive = status;
        } else {
            console.error("Статус активности должен быть булевым.");
        }
    }

    show() {
        console.log(`--- Информация о счете ${this.#accountNumber} ---`);
        console.log(`Номер счета: ${this.#accountNumber}`);
        console.log(`Баланс: ${this.#balance}`);
        console.log(`Активен: ${this.#isActive ? 'Да' : 'Нет'}`);
    }

    delete() {
        console.warn(`Удаление счета ${this.#accountNumber}. Поля будут обнулены.`);
        this.#accountNumber = null;
        this.#balance = null;
        this.#isActive = null;
    }

    copy() {
        console.log(`Создана ссылка на счет ${this.#accountNumber}.`);
        return this;
    }

    #checkFunds(amount) {
        return this.#balance >= amount;
    }

    withdraw(amount) {
        if (this.#isActive && this.#checkFunds(amount)) {
            this.#balance -= amount;
            console.log(`Списано ${amount}. Новый баланс: ${this.#balance}`);
            return true;
        }
        console.error("Невозможно списать средства: недостаточно средств или счет неактивен.");
        return false;
    }

    static clone(original) {
        const newInstance = new BankAccount(
            original.#accountNumber,
            original.#balance,
            original.#isActive
        );
        console.log(`Статическое клонирование: создан новый BankAccount с номером ${newInstance.accountNumber}.`);
        return newInstance;
    }
}