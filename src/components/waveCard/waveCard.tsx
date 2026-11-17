import { type FC } from 'react'
import { Card } from 'react-bootstrap'
import './waveCard.css'

interface Props {
    name: string;
    desc: string;
    img: string;
    onClick: () => void;
}

const WaveCard: FC<Props> = ({ name, desc, img, onClick }) => (
    <Card className="waveCard" onClick={onClick}>
        <Card.Img className="waveCardImage" src={"/gearsLoading.png"} />
        <Card.Body>            
            <div className="waveCardTitle">
                <Card.Text>{name}</Card.Text>
            </div>
            <div className="waveCardDescription">
                <Card.Text>{desc}</Card.Text>
            </div>
        </Card.Body>
    </Card>
)

export default WaveCard;