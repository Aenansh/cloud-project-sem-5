import Card from "@/components/Card";
import Sort from "@/components/Sort";
import { FileType, SearchParamProps } from "@/index";
import { getFiles, getTotalSpaceUsed } from "@/lib/actions/fileactions";
import {
  convertFileSize,
  getFileTypesParams,
  getUsageSummary,
} from "@/lib/utils";
import { Models } from "node-appwrite";
import React from "react";

const page = async ({ searchParams, params }: SearchParamProps) => {
  const type = ((await params)?.type as string) || "";
  const searchText = ((await searchParams)?.query as string) || "";
  const sort = ((await searchParams)?.sort as string) || "";
  const types = getFileTypesParams(type) as FileType[];
  const files = await getFiles({ types, searchText, sort });

  const totalSize = await getTotalSpaceUsed();

  const path = getFileTypesParams(type);

  let space = "0 MB";
  switch (path[0]) {
    case "document":
      space = convertFileSize(totalSize["document"].size);
      break;
    case "image":
      space = convertFileSize(totalSize["image"].size);
      break;
    case "video":
      space = convertFileSize(
        totalSize["video"].size + totalSize["audio"].size
      );
      break;
    default:
      space = convertFileSize(totalSize["other"].size);
  }

  return (
    <div className="page-container">
      <section className="w-full">
        <h1 className="h1 capitalize">{type}</h1>
        <div className="total-size-section">
          <p className="body-1">
            Total <span className="h5">{space}</span>
          </p>
          <div className="sort-container">
            <p className="body-1 hidden sm:block text-light-200">Sort by:</p>
            <Sort />
          </div>
        </div>
      </section>
      {/* Render files */}
      {files.total > 0 ? (
        <section className="file-list">
          {files.documents.map((file: Models.Document) => (
            <Card key={file.$id} file={file} />
          ))}
        </section>
      ) : (
        <p className="empty-list">No files uploaded</p>
      )}
    </div>
  );
};

export default page;
