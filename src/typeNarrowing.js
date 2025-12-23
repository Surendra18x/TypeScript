function isChaiOrder(obj) {
    return (typeof obj === "object" && obj !== null
        && typeof obj.type === "string" && typeof obj.sugar === "number");
}
function serveOrder(item) {
    if (isChaiOrder(item)) {
        return "serving chai ".concat(item.type, " with sugar ").concat(item.sugar);
    }
    return "serving default chai ".concat(item);
}
console.log(serveOrder({ type: "ginger tea", sugar: 10 }));
