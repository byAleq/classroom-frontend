import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";
import {BaseRecord, DataProvider, GetListParams, GetListResponse} from "@refinedev/core";
import { API_URL } from "./constants";
import { Subject } from "../types";

import { MOCK_SUBJECTS } from "../Constants/mock-data";

export const  dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({resource}:
                                                         GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== 'subjects')
      return {data: [] as TData[], total: 0};
    
    return {
      data: MOCK_SUBJECTS as unknown as TData[],
      total: MOCK_SUBJECTS.length,
    }
  },

  getOne: async () => {throw new Error('This function is not present in mock')},
  create: async () => {throw new Error('This function is not present in mock')},
  update: async () => {throw new Error('This function is not present in mock')},
  deleteOne: async () => {throw new Error('This function is not present in mock')},

  getApiUrl: () => '',
};
