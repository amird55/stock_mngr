import React, {useEffect, useState} from 'react';
import styles from "./CategoryForm.module.css";

function CategoryForm({addMaterial,initData,hideForm}) {
    const [formData, setFormData] = useState({});
    useEffect(() => {
        setFormData(initData);
    }, [initData]);
    const handleChange = (name,val) => {
        let newForm = {...formData};
        newForm[name] = val;
        setFormData(newForm);
    }
    const sendForm = () => {
        addMaterial(formData);
        setFormData({id:-1, name:''  ,Qty:''});
    }
    return (
        <>
            <h2>Category Form</h2>
            <div>
                <label className={styles.w100} >שם </label>
                <input value={formData.name}  onChange={(e) => handleChange("name" ,e.target.value)} />
            </div>
            <div>
                <label className={styles.w100} >צבע </label>
                <input type="color" value={formData.Color}  onChange={(e) => handleChange("Color" ,e.target.value)} />
            </div>
            <div>
                <label htmlFor=""></label>
                <button onClick={()=>{sendForm()}}>שמירה</button>
            </div>
            <div>
                <label htmlFor=""></label>
                <button onClick={()=>{hideForm()}}>ביטול</button>
            </div>

        </>
    );
}

export default CategoryForm;