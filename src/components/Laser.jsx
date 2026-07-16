function Laser({ shipPosition, laserPosition }) {

    const positions=[
        "15%",
        "50%",
        "85%"
    ];

    return(

        <div
        className="laser"
        style={{
            left:positions[shipPosition],
            top: `${laserPosition}%`
        }}
        >
            🔴
        </div>

    );
}

export default Laser;