import { BankAccount } from './bankAccount.js';

export class DepositAccount extends BankAccount {
    #interestRate;

    constructor(number, initialBalance, active, rate) {
        super(number, initialBalance, active);
        this.#interestRate = rate;
        console.log(`DepositAccount ${this.accountNumber} created with rate ${rate}%.`);
    }

    get interestRate() {
        return this.#interestRate;
    }

    set interestRate(rate) {
        if (typeof rate === 'number' && rate >= 0) {
            this.#interestRate = rate;
        } else {
            console.error("Процентная ставка должна быть неотрицательным числом.");
        }
    }

    show() {
        super.show();
        console.log(`Процентная ставка (Deposit): ${this.#interestRate}%`);
        console.log('---------------------------------');
    }

    delete() {
        super.delete();
        this.#interestRate = null;
        console.log(`DepositAccount: Поле ставки также обнулено.`);
    }

    copy() {
        console.log(`DepositAccount: Создана ссылка на депозитный счет ${this.accountNumber}.`);
        return this;
    }

    static clone(original) {
        const newInstance = new DepositAccount(
            original.accountNumber,
            original.balance,
            original.isActive,
            original.#interestRate
        );
        console.log(`Статическое клонирование: создан новый DepositAccount с номером ${newInstance.accountNumber}.`);
        return newInstance;
    }
}