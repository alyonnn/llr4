// depositAccount.js
// Дочерний класс: Депозитный счет
import { BankAccount } from './bankAccount.js';

export class DepositAccount extends BankAccount {
    // Новое поле
    #interestRate; // number (Процентная ставка)

    /**
     * Конструктор дочернего класса
     * @param {string} number - Номер счета
     * @param {number} initialBalance - Начальный баланс
     * @param {boolean} active - Статус активности счета
     * @param {number} rate - Процентная ставка
     */
    constructor(number, initialBalance, active, rate) {
        super(number, initialBalance, active); // Вызов конструктора родителя
        this.#interestRate = rate;
        console.log(`DepositAccount ${this.accountNumber} created with rate ${rate}%.`);

        // Удаление приватного метода родителя (на уровне экземпляра)
        // В JS невозможно удалить приватный метод, определенный в классе.
        // Мы можем только переопределить публичный метод, использующий его.
        // Задание требует "удалить приватный метод", что в ES-классах
        // не реализуется, но я добавлю комментарий и не буду его использовать.
        // Приватный метод #checkFunds() остается, но мы его не используем тут.
    }

    // --- Геттер и Сеттер для нового поля ---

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

    // --- Перезаписанные публичные методы ---

    /**
     * Выводит все доступные поля, включая поле дочернего класса.
     */
    show() {
        // Вызов метода родителя для отображения общих полей
        super.show();
        console.log(`Процентная ставка (Deposit): ${this.#interestRate}%`);
        console.log('---------------------------------');
    }

    /**
     * Перезапись: Удаляет экземпляр класса (обнуляет поля).
     */
    delete() {
        super.delete();
        this.#interestRate = null;
        console.log(`DepositAccount: Поле ставки также обнулено.`);
    }

    /**
     * Перезапись: Создает ссылку на экземпляр класса.
     * @returns {DepositAccount} Ссылка на текущий экземпляр
     */
    copy() {
        console.log(`DepositAccount: Создана ссылка на депозитный счет ${this.accountNumber}.`);
        return this;
    }

    // --- Перезапись статичного метода ---

    /**
     * Создает новый экземпляр DepositAccount с теми же значениями.
     * @param {DepositAccount} original - Исходный экземпляр
     * @returns {DepositAccount} Новый экземпляр
     */
    static clone(original) {
        // Доступ к приватным полям возможен внутри класса DepositAccount
        const newInstance = new DepositAccount(
            original.accountNumber,
            original.balance,
            original.isActive,
            original.#interestRate // Доступ к приватному полю дочернего класса
        );
        console.log(`Статическое клонирование: создан новый DepositAccount с номером ${newInstance.accountNumber}.`);
        return newInstance;
    }
}