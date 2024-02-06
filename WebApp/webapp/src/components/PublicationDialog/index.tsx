import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ROUTE_NAMES } from "../../constants";
import { Crawler } from "../../models/Crawler";
import { Publication, PublicationDTO } from "../../models/Publication";
import { AppDispatch, RootState } from "../../store";
import { thunks as crawlerThunks } from "../../store/crawler.slice";
import publicationSlice, { thunks } from "../../store/publication.slice";
import { ThunksObject } from "../../store/slicefactory";
import { createEntityDialogs } from "../EntityDialog";

const { getAll: getAllCrawlersThunk } = crawlerThunks;

export function PublicationDialog() {
	const dispatch = useDispatch<AppDispatch>();
	const { all: crawlers } = useSelector((state: RootState) => state.crawler);
	const relatedEntities = {
		crawler: crawlers
	};

	useEffect(() => {
		dispatch(getAllCrawlersThunk!());
	}, [dispatch]);

	const Dialog = createEntityDialogs<Publication, PublicationDTO, ThunksObject>({
		sliceName: "publication",
		thunks,
		slice: publicationSlice,
		entityName: "publication",
		relatedEntities,
		infoDialogFields: current => [
			{
				type: "plain",
				name: "ID",
				value: current?._id
			},
			{
				type: "link",
				name: "Website",
				url: current?.url
			},
			{
				type: "plain",
				name: "Description",
				value: current?.description
			},
			{
				type: "plain",
				name: "Articles count",
				value: current?.articles.length.toString()
			},
			{
				type: "link",
				name: "Found by",
				url: `${ROUTE_NAMES.crawlers}/${current?.publicationCrawler.crawler._id}`,
				value: current?.publicationCrawler.crawler._id
			}
		],
		formDialogFields: current => ({
			name: {
				label: "Name",
				type: "plain",
				required: true
			},
			description: {
				label: "Description",
				type: "plain",
			},
			url: {
				label: "URL",
				type: "plain",
				required: true,
			},
			crawlerId: {
				label: "Crawler",
				type: "select",
				initialValue: current?.publicationCrawler?.crawler,
				optionsComparator: function (first: Crawler, second: Crawler) {
					return first._id === second._id;
				},
				labelFactory: function (option: Crawler) {
					return `[${option.active ? "ACTIVE" : "DISABLED"}] ${option?._id}`;
				},
				transformOption(option: Crawler) {
					return option?._id;
				},
				options: relatedEntities?.crawler || [],
				required: true
			}
		})
	});

	return <Dialog />;
}
