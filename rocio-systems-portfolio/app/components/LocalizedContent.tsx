"use client";
import {Children,cloneElement,isValidElement,type ReactNode,type ReactElement} from "react";
import {usePortfolioExperience} from "./PortfolioExperience";
import {portfolioText,type PortfolioLanguage} from "./portfolio-language";

const textAttributes=["alt","title","placeholder","aria-label","aria-description"];
function localize(node:ReactNode,lang:PortfolioLanguage):ReactNode{
 if(typeof node==="string")return portfolioText(node,lang);
 if(!isValidElement(node))return node;
 const element=node as ReactElement<Record<string,unknown>>;
 if(typeof element.type==="string"&&["script","style"].includes(element.type))return element;
 const updates:Record<string,unknown>={};
 for(const attribute of textAttributes)if(typeof element.props[attribute]==="string")updates[attribute]=portfolioText(element.props[attribute] as string,lang);
 if(element.props.children!==undefined)updates.children=Children.map(element.props.children as ReactNode,child=>localize(child,lang));
 return cloneElement(element,updates);
}
export default function LocalizedContent({children}:{children:ReactNode}){
 const {lang}=usePortfolioExperience();
 return <>{Children.map(children,child=>localize(child,lang))}</>;
}
