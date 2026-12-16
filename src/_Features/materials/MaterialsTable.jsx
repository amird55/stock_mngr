import React from 'react';
import style from "./MaterialsTable.module.css"
import { FaTrash } from "react-icons/fa";
import CategData  from "../Categories/CategData.js";

function MaterialsTable({mData,deleteFunc,editFunc}) {
    return (
        <table className={style.materials_table}>
            <thead>
            <tr>
                <th></th>
                <th>שם</th>
                <th>קטגוריה</th>
                <th>כמות</th>
                <th></th>
            </tr>
            </thead>
            <tbody>
            {mData.map((item, index) => (
                <tr key={index}>
                    <td>
                        <button onClick={()=>editFunc(item,index)}>
                            עריכה
                        </button>
                    </td>
                    <td>{item.name}</td>
                    <td>{(item.Categ<0)?"":CategData[item.Categ].name}</td>
                    <td>{item.Qty}</td>
                    <td>
                        <FaTrash onClick={() => {deleteFunc(index)}}/>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}

export default MaterialsTable;