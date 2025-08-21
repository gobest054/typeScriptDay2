interface Profile{
    name:string;
    age:number;
    adress:string
}

type ProfileDraft = Partial<Profile>;

const draft : ProfileDraft={
    name:"John"
}
// {name?:string?; age:number; adress?:string?}