import { memo } from "react";
import styled from "@emotion/styled";

const S = {
  Card: styled.div`
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 10px;
    padding: 16px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  `,
  CardTitle: styled.div`
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--text);
  `,
  TableWrapper: styled.div`
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  `,
  Table: styled.table`
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: 12px;

    th {
      text-align: left;
      font-size: 11px;
      font-weight: 400;
      color: var(--muted);
      padding: 8px 12px;
      border-bottom: 0.5px solid var(--border);
      white-space: nowrap;
    }

    td {
      padding: 10px 12px;
      border-bottom: 0.5px solid var(--border);
      color: var(--text);
      vertical-align: middle;
      white-space: nowrap;
    }

    /* Allow the product name column to wrap if needed but keep a min-width */
    td:nth-of-type(2) {
      white-space: normal;
      min-width: 200px;
    }

    tr {
      transition: background-color 0.15s ease;
    }

    tr:hover td {
      background-color: var(--surface2);
    }

    tr:last-child td {
      border-bottom: none;
    }
  `,
  ProductName: styled.span`
    font-weight: 500;
    color: var(--text);
  `,
  ProductContent: styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
  `,
  ProductImage: styled.img`
    width: 36px;
    height: 36px;
    border-radius: 6px;
    object-fit: cover;
    border: 0.5px solid var(--border);
    background: var(--bg);
  `,
  ProductImagePlaceholder: styled.div`
    width: 36px;
    height: 36px;
    border-radius: 6px;
    border: 0.5px solid var(--border);
    background: var(--surface2);
  `,
  RevenueCell: styled.td`
    color: var(--accent);
    font-weight: 600;
  `,
  EmptyRowCell: styled.td`
    text-align: center;
    color: var(--muted);
    padding: 20px 0;
  `,
};

export const TopProducts = memo(({ products = [] }) => {
  const hasProducts = Boolean(products && products.length > 0);

  return (
    <S.Card>
      <S.CardTitle>Top Products</S.CardTitle>
      <S.TableWrapper>
        <S.Table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Product Name</th>
              <th>Total Sold</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {hasProducts ? (
              products.map((product, index) => (
                <tr key={product._id || product.id || index}>
                  <td>
                    <S.ProductName>#{index + 1}</S.ProductName>
                  </td>
                  <td>
                    <S.ProductContent>
                      {product.image ? (
                        <S.ProductImage
                          src={product.image}
                          alt={product.productName || "Product"}
                        />
                      ) : (
                        <S.ProductImagePlaceholder />
                      )}
                      <S.ProductName>{product.productName}</S.ProductName>
                    </S.ProductContent>
                  </td>
                  <td>{Number(product.totalSold || 0).toLocaleString("en-IN")}</td>
                  <S.RevenueCell>
                    ₹{Number(product.revenue || 0).toLocaleString("en-IN")}
                  </S.RevenueCell>
                </tr>
              ))
            ) : (
              <tr>
                <S.EmptyRowCell colSpan="4">
                  No top products found.
                </S.EmptyRowCell>
              </tr>
            )}
          </tbody>
        </S.Table>
      </S.TableWrapper>
    </S.Card>
  );
});

TopProducts.displayName = "TopProducts";

export default TopProducts;

