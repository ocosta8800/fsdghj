import React from 'react';

const Awards: React.FC = () => {
    return (
        <div className="py-16 bg-brand-offwhite text-center">
            <p className="text-sm tracking-widest text-gray-500 mb-6">AWARDS</p>
            <div className="inline-flex items-center space-x-6 border border-gray-200 p-8 rounded-lg bg-white">
                <img src="https://static.tacdn.com/img2/awards/TC_2021_LL@2x.png" alt="Trip Advisor Travelers' Choice 2021" className="h-24"/>
                <div>
                    <p className="font-semibold">2021 Trip Advisor Travelers Choice</p>
                    <p className="text-gray-600">Hotel</p>
                </div>
            </div>
        </div>
    );
};

export default Awards;