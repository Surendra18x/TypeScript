type chai = {
    name: string;
    quantity: number;
    ginger: true;
}


const makeChai = (tea:Partial<chai>) => {
    console.log(`this is the chai ${tea.name}`)
}

makeChai({name:"b"})

type classroom = {
    section?: string;
    quantity?: number;
}

const mandatoryClass = (standard:Required<classroom>) => {
    console.log(`this is standard section ${standard.section}`)
}

mandatoryClass({section:"b",quantity:25})