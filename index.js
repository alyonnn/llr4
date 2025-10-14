// index.js
import { DepositAccount } from './depositAccount.js';

console.log("--- Начало работы index.js ---");

// Создать массив из 2 экземпляров класса с разными значениями.
const accountsArray = [
    new DepositAccount("DP1001", 150000.50, true, 4.5),
    new DepositAccount("DP1002", 50000.00, false, 3.8)
];

// Вызвать в обоих метод show
console.log("\n--- Вызов метода show() для всех счетов ---");
accountsArray.forEach(account => account.show());

// --- Демонстрация дополнительных методов ---

// 1. Демонстрация статического clone
const clonedAccount = DepositAccount.clone(accountsArray[0]);
accountsArray[0].accountNumber = "DP1001-OLD"; // Изменяем оригинал
clonedAccount.accountNumber = "DP1003";        // Изменяем клон
console.log("\n--- Проверка клонирования (===):");
console.log("Оригинал и клон идентичны?", accountsArray[0] === clonedAccount); // false
clonedAccount.show();

// 2. Демонстрация copy
const accountReference = accountsArray[1].copy();
console.log("\n--- Проверка копирования (===):");
console.log("Счета ссылаются на один и тот же объект?", accountsArray[1] === accountReference); // true
accountReference.interestRate = 5.0; // Изменение через ссылку
accountsArray[1].show(); // Видим изменение

// 3. Демонстрация delete
console.log("\n--- Вызов метода delete() ---");
accountsArray[1].delete();
accountsArray[1].show(); // Поля должны быть null/обнулены