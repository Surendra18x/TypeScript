type masalaChai = {
    milk:number;
    water:number
}

interface tea {
    teaType:"ginger" | "lemon"
} 

class Difftea implements tea{
    teaType: "ginger" | "lemon" = "ginger"
}

class ChaiOrder implements masalaChai {
    milk = 50;
    water = 100;
}


type base = {milk:number}
type extra = {masala?:number}
type tastyChai = base & extra

const cup: tastyChai = {
    milk: 50, 
}

type config = {
    readonly appName: string;
    version: number
}

const cfg: config = {
    appName:"MasterGi",
    version: 1
}

// cfg.appName = "react"