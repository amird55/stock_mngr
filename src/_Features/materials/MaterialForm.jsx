import React from 'react';
import styles from './MaterialForm.module.css'

function MaterialForm() {
    return (
        <>
            <div>
                <label className={styles.w100} >שם החומר</label>
                <input placeholder="שם" />
            </div>
            <div>
                <label className={styles.w100} >כמות</label>
                <input  />
            </div>
        </>
    );
}

export default MaterialForm;