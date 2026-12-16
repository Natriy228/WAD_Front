import { Button } from 'react-bootstrap'

import "./pagination.css"

interface PaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
	if (totalPages <= 1){
		return null;
	}

	return (
		<div className="paginationField">
			<Button className="paginationButton" onClick={() => { if (currentPage > 1) onPageChange(1) }}>1</Button>
			<Button className="paginationButton" onClick={() => { if (currentPage > 1) onPageChange(currentPage - 1) }}>←</Button>
				<div className="pageNum">{currentPage}</div>
			<Button className="paginationButton" onClick={() => { if (currentPage < totalPages) onPageChange(currentPage + 1) }}>→</Button>
			<Button className="paginationButton" onClick={() => { if (currentPage < totalPages) onPageChange(totalPages) }}>L</Button>
		</div>
	);
};