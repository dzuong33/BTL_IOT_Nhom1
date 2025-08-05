import React, { useState } from 'react';
import Cards from '../components/Cards';
import Clock from '../components/Clock';
import Led from '../components/Led';
import DataChart from '../components/DataChart';

const Dashboard = ({
    temp,
    setTemp,
    humi,
    setHumi,
    light,
    setLight,
    label,
    setLabel,
    tempCard,
    setTempCard,
    humiCard,
    setHumiCard,
    lightCard,
    setLightCard,
    bgHumi,
    setBgHumi,
    bgTemp,
    setBgTemp,
    bgLight,
    setBgLight,
    isCheckedLight,
    setIsCheckedLight,
    isCheckedFan,
    setIsCheckedFan,
    dbCard,
    setDbCard,
    db,
    setDb,
    isCheckedLight1,
    setIsCheckedLight1,
    bgDb,
    setBgDb,
    bgLed,
    setBgLed,
    bgFan,
    setBgFan
}) => {
    return (
        <div>
            
            <hr className="mr-[100px]" />

            <div className="mr-[100px] mt-10">
                <Cards
                    tempCard={tempCard}
                    setTempCard={setTempCard}
                    humiCard={humiCard}
                    setHumiCard={setHumiCard}
                    lightCard={lightCard}
                    setLightCard={setLightCard}
                    bgHumi={bgHumi}
                    setBgHumi={setBgHumi}
                    bgTemp={bgTemp}
                    setBgTemp={setBgTemp}
                    bgLight={bgLight}
                    setBgLight={setBgLight}
                    dbCard={dbCard}
                    setDbCard={setDbCard}
                    bgDb={bgDb}
                    setBgDb={setBgDb}
                />
            </div>

            <div className="mt-[40px] mr-[120px] flex justify-around items-center">
                <div className="w-[70%]">
                    <DataChart
                        temp={temp}
                        setTemp={setTemp}
                        humi={humi}
                        setHumi={setHumi}
                        light={light}
                        setLight={setLight}
                        label={label}
                        setLabel={setLabel}
                        dbCard={dbCard}
                        setDbCard={setDbCard}
                        db={db}
                        setDb={setDb}
                    />
                </div>
                <div className="w-[30%]">
                    <Led
                        isCheckedLight={isCheckedLight}
                        setIsCheckedLight={setIsCheckedLight}
                        isCheckedFan={isCheckedFan}
                        setIsCheckedFan={setIsCheckedFan}
                        isCheckedLight1={isCheckedLight1}
                        setIsCheckedLight1={setIsCheckedLight1}
                        lightCard = {lightCard}
                        setLightCard= {setLightCard}
                        bgLed = {bgLed}
                        setBgLed = {setBgLed}
                        bgFan = {bgFan}
                        setBgFan={setBgFan}
                    />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
