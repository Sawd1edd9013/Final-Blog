import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { PostCard, Pagination, Search } from "./components";
import { PAGINATION_LIMIT } from "../../constans";
import { request } from "../../utils/request";
import { debounce } from "./utils";

const MainContainer = ({ className }) => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [shouldSearch, setShouldSearch] = useState(false);
  const [searchPhrase, setSearchPhrase] = useState("");

  useEffect(() => {
    request(
      `/api/posts?search=${searchPhrase}&page=${page}&limit=${PAGINATION_LIMIT}`,
    ).then(({ data }) => {
      setPosts(data.posts);
      setLastPage(data.lastPage);
    });
  }, [page, shouldSearch]);

  const startDelayedSearch = useMemo(() => debounce(setShouldSearch, 2000), []);

  const onSearch = ({ target }) => {
    setSearchPhrase(target.value);
    setPage(1);
    startDelayedSearch(!shouldSearch);
  };

  return (
    <div className={className}>
      <Search searchPhrase={searchPhrase} onChange={onSearch} />

      <div className="content">
        {posts.length ? (
          <div className="post-list">
            {posts.map(({ id, title, imageUrl, publishedAt, comments }) => (
              <PostCard
                key={id}
                id={id}
                title={title}
                imageUrl={imageUrl}
                publishedAt={publishedAt}
                commentsCount={comments.length}
              />
            ))}
          </div>
        ) : (
          <div className="no-posts-found">Статьи не найдены</div>
        )}
      </div>

      {lastPage > 1 && (
        <div className="pagination">
          <Pagination page={page} lastPage={lastPage} setPage={setPage} />
        </div>
      )}
    </div>
  );
};

export const Main = styled(MainContainer)`
  min-height: calc(100vh - 120px);
  display: flex;
  flex-direction: column;

  & .content {
    flex: 1;
  }

  & .post-list {
    display: flex;
    flex-wrap: wrap;
    padding: 20px;
  }

  & .no-posts-found {
    font-size: 18px;
    margin-top: 40px;
    text-align: center;
  }

  & .pagination {
    padding: 0 0 20px;
  }
  padding-top: 40px;
`;
