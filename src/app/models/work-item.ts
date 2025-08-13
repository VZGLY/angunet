import { subjectItem } from "./subject-item";

export interface workItem{
    title : string;
    subjects : subjectItem[];
    description : any;
    key : string
}