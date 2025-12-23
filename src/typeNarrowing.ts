type ChaiOrder = {
    type: string
    sugar: number
}

function isChaiOrder(obj:any): obj is ChaiOrder{
    return (
        typeof obj === "object" && obj !== null 
        && typeof obj.type === "string" && typeof obj.sugar === "number"
    )
}

function serveOrder(item:ChaiOrder | string){
    if(isChaiOrder(item)){
        return `serving chai ${item.type} with sugar ${item.sugar}`
    }

    return `serving default chai ${item}`
}

console.log(serveOrder({type: "ginger tea", sugar: 10}))