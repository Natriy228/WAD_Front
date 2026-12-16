import { type FC } from 'react'
import { Card } from 'react-bootstrap'
import './waveCard.css'

interface Props {
    name: string;
    desc: string;
    img: string;
    owner: boolean | null;
    onClick: () => void;
    toDelete: () => void;
}

const WaveCard: FC<Props> = ({ name, desc, img, owner, onClick, toDelete }) => (
    <Card className="waveCard">
        {(img !== "") && <Card.Img className="waveCardImage" onClick={onClick} src={img} />}
        {(img === "") && <Card.Img className="waveCardImage" onClick={onClick} src={"/gearsLoading.png"} />}
        <Card.Body> 
            {owner && <button type="button" onClick={toDelete} className="deleteButton"><img src="/icons/button_add.png" className="deleteButtonImage" width={40} height={40}></img></button>}     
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