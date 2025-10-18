import { DepositAccount } from './depositAccount.js';

console.log("--- Начало работы index.js ---");

const accountsArray = [
    new DepositAccount("DP1001", 150000.50, true, 4.5),
    new DepositAccount("DP1002", 50000.00, false, 3.8)
];

console.log("\n--- Вызов метода show() для всех счетов ---");
accountsArray.forEach(account => account.show());

const clonedAccount = DepositAccount.clone(accountsArray[0]);
accountsArray[0].accountNumber = "DP1001-OLD";
clonedAccount.accountNumber = "DP1003";
console.log("\n--- Проверка клонирования (===):");
console.log("Оригинал и клон идентичны?", accountsArray[0] === clonedAccount);
clonedAccount.show();

const accountReference = accountsArray[1].copy();
console.log("\n--- Проверка копирования (===):");
console.log("Счета ссылаются на один и тот же объект?", accountsArray[1] === accountReference);
accountReference.interestRate = 5.0;
accountsArray[1].show();

console.log("\n--- Вызов метода delete() ---");
accountsArray[1].delete();
accountsArray[1].show();