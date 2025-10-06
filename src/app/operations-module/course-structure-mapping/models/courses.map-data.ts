import { CoursesList } from "./courses-list.enum";
import { FreeVersion } from "../services/free-version.service";
import { BUTTON_NAME_MAP } from "./button-name.map";
import { DSAndAlgo } from "../services/ds-algo.services";
import { Python } from "../services/python.service";
export const COURSES_MAP: { [courseName: string]: any } = {
   
    [BUTTON_NAME_MAP[CoursesList.FreeVersion]]:FreeVersion,
    [BUTTON_NAME_MAP[CoursesList.DataStructuresAlgorithms]]: DSAndAlgo,
    [BUTTON_NAME_MAP[CoursesList.Python]]: Python

}