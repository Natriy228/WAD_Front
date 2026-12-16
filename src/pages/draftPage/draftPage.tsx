import { type FC, useEffect } from "react";
import { Button } from "react-bootstrap";

import { useSelector, useDispatch } from "react-redux";
import { type AppDispatch, type RootState } from "../../store.ts"

import "./draftPage.css";
import { getDraft, setDraftValue, setImage } from "../../slices/wavesSlice.ts";

export const DraftPage: FC = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { cardDraft } = useSelector((state: RootState) => state.curCards);

  useEffect(() => {
    dispatch(getDraft())
  }, []);

  if (!cardDraft) {
    return (
        <div className="tapeErrorText">Загрузка...</div>
    )
  }

  return (
    <div className="draftPage">
        <div className="defaultInputsContainer">
          <div className="pageLabel">Черновик</div>
            <div className="draftHeader afterDraftPageLabel">Стандартные данные (для создания черновика)</div>
            <input name="name" className="inputTextField" placeholder="Название" value={cardDraft?.name} onChange={(event) => dispatch(setDraftValue({VID: 0, str: event.target.value}))} />
            <input name="desc" className="inputTextField wideInputTextField" placeholder="Описание" value={cardDraft?.desc} onChange={(event) => dispatch(setDraftValue({VID: 1, str: event.target.value}))} />
            <div className="fileInput">
              <div className="defText">Картинка:</div>
              <input type="file" className="selectFileButton" onChange={(event) => dispatch(setImage(event.target.files))}/>
            </div>
            <div className="fileInput">
              <div className="defText">Видео:</div>
              <input type="file" className="selectFileButton" />
            </div>
        </div>
        <div className="extraInputsContainer">
            <div className="draftHeader">Дополнительные данные (для публикации черновика)</div>
            <input name="lowWave" className="inputTextField" placeholder="Нижняя граница" value={cardDraft?.lowWave} onChange={(event) => dispatch(setDraftValue({VID: 2, str: event.target.value}))} />
            <input name="highWave" className="inputTextField" placeholder="Верхня граница" value={cardDraft?.highWave} onChange={(event) => dispatch(setDraftValue({VID: 3, str: event.target.value}))} />
        </div>
        <div className="draftControls">
            <Button className="deactivatedSubmitButton">Создать</Button>
            <Button className="deactivatedSubmitButton">Опубликовать</Button>
        </div>
    </div>
  );
};