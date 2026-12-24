const inventory = {};


/* -------------------------
   INITIALIZE INVENTORY
------------------------- */

function initializeInventory() {

    Object.entries(VEGETABLES).forEach(
        ([key, vegetable]) => {

            inventory[key] = {
                quantity: vegetable.startingStock
            };

        }
    );

}


/* -------------------------
   GET STOCK
------------------------- */

function getStock(key) {

    if (!inventory[key]) {
        return 0;
    }

    return inventory[key].quantity;

}


/* -------------------------
   CHECK STOCK
------------------------- */

function hasEnoughStock(
    key,
    amount
) {

    return getStock(key) >= amount;

}


/* -------------------------
   REMOVE STOCK
------------------------- */

function removeStock(
    key,
    amount
) {

    if (!hasEnoughStock(
        key,
        amount
    )) {

        return false;

    }


    inventory[key].quantity -=
        amount;


    return true;

}


/* -------------------------
   ADD STOCK
------------------------- */

function addStock(
    key,
    amount
) {

    if (!inventory[key]) {

        inventory[key] = {
            quantity: 0
        };

    }


    inventory[key].quantity +=
        amount;

}


/* -------------------------
   FORMAT KG
------------------------- */

function formatKg(
    amount
) {

    return `${amount.toFixed(1)} kg`;

}