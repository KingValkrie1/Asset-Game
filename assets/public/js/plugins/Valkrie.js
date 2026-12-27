/*:
 * @plugindesc LUST MOD resource adapter for this RPG Maker MV game build.
 * @author Valkrie
 *
 * @help
 * Variable mapping verified from this project's data/System.json:
 * money = variable 1 (Uang yang dimiliki)
 * stamina = variable 3 (Stamina)
 * life = variable 7 (Poin hidup)
 *
 * This adapter adds positive safe integer amounts to those variables. It does
 * not claim that arbitrary high values are valid for every game event.
 */
(function() {
    "use strict";

    var RESOURCE_VARIABLES = {
        money: 1,
        stamina: 3,
        life: 7
    };
    var MAX_SAFE_INTEGER = 9007199254740991;

    window.LustModGameAdapter = {
        add: function(resource, amount) {
            var variableId = RESOURCE_VARIABLES[resource];
            if (!variableId || !window.$gameVariables) return false;
            if (typeof amount !== "number" || !isFinite(amount) || amount <= 0 || Math.floor(amount) !== amount || amount > MAX_SAFE_INTEGER) return false;

            var currentValue = Number(window.$gameVariables.value(variableId));
            if (!isFinite(currentValue) || Math.abs(currentValue) > MAX_SAFE_INTEGER) return false;
            var nextValue = currentValue + amount;
            if (!isFinite(nextValue) || Math.abs(nextValue) > MAX_SAFE_INTEGER || nextValue === currentValue) return false;

            window.$gameVariables.setValue(variableId, nextValue);
            return true;
        }
    };
})();
